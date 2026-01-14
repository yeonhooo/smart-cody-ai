import boto3
from moto import mock_dynamodb, mock_s3
from typing import Dict, List, Optional
from datetime import datetime
import uuid
import json


class MockAWSService:
    """Mock AWS 서비스를 관리하는 클래스"""
    
    def __init__(self):
        self.dynamodb_mock = mock_dynamodb()
        self.s3_mock = mock_s3()
        self.dynamodb = None
        self.s3 = None
        self.table_name = "smart-assistant-data"
        self.bucket_name = "smart-assistant-files"
    
    def start(self):
        """Mock AWS 서비스 시작"""
        self.dynamodb_mock.start()
        self.s3_mock.start()
        
        # DynamoDB 설정
        self.dynamodb = boto3.resource('dynamodb', region_name='us-east-1')
        self._create_dynamodb_table()
        
        # S3 설정
        self.s3 = boto3.client('s3', region_name='us-east-1')
        self._create_s3_bucket()
    
    def stop(self):
        """Mock AWS 서비스 중지"""
        self.dynamodb_mock.stop()
        self.s3_mock.stop()
    
    def _create_dynamodb_table(self):
        """DynamoDB 테이블 생성"""
        try:
            self.dynamodb.create_table(
                TableName=self.table_name,
                KeySchema=[
                    {'AttributeName': 'PK', 'KeyType': 'HASH'},
                    {'AttributeName': 'SK', 'KeyType': 'RANGE'}
                ],
                AttributeDefinitions=[
                    {'AttributeName': 'PK', 'AttributeType': 'S'},
                    {'AttributeName': 'SK', 'AttributeType': 'S'},
                ],
                BillingMode='PAY_PER_REQUEST'
            )
        except Exception as e:
            print(f"테이블 생성 중 오류: {e}")
    
    def _create_s3_bucket(self):
        """S3 버킷 생성"""
        try:
            self.s3.create_bucket(Bucket=self.bucket_name)
        except Exception as e:
            print(f"버킷 생성 중 오류: {e}")
    
    def get_table(self):
        """DynamoDB 테이블 반환"""
        return self.dynamodb.Table(self.table_name)
    
    def get_s3_client(self):
        """S3 클라이언트 반환"""
        return self.s3


# 전역 Mock AWS 서비스 인스턴스
mock_aws_service = MockAWSService()
