import { Component } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nhap-kho',
  imports: [    CommonModule,           // <-- Cần có
    ReactiveFormsModule,  NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzDatePickerModule,
    NzInputNumberModule,
    NzCardModule],
  templateUrl: './nhap-kho.html',
  styleUrl: './nhap-kho.scss',
})
export class NhapKho {
  nhapKhoForm!: FormGroup;
    // Danh sách nhà cung cấp (cho Select)
    nhaCungCapList = [
      { label: 'Công ty A', value: 'cty_a' },
      { label: 'Công ty B', value: 'cty_b' },
      { label: 'Công ty C', value: 'cty_c' }
    ];
  
    // Danh sách hàng hóa
    hangHoaList = [
      { label: 'Hàng hóa 1', value: 'hh1' },
      { label: 'Hàng hóa 2', value: 'hh2' },
      { label: 'Hàng hóa 3', value: 'hh3' }
    ];
  constructor(private fb: FormBuilder, private message: NzMessageService) {
    this.nhapKhoForm = this.fb.group({
      maPhieu: ['', [Validators.required]],           // Mã phiếu - bắt buộc
      ngayNhap: [null, [Validators.required]],        // Ngày nhập - bắt buộc
      nhaCungCap: [null, [Validators.required]],      // Nhà cung cấp - bắt buộc
      hangHoa: [null, [Validators.required]],         // Hàng hóa - bắt buộc
      soLuong: [0, [Validators.required, Validators.min(1)]],  // Số lượng - bắt buộc, tối thiểu 1
      donGia: [0, [Validators.required, Validators.min(0)]],   // Đơn giá - bắt buộc, >= 0
      ghiChu: ['']
    });
  }

  // Hàm submit form
  onSubmit(): void {
    if (this.nhapKhoForm.valid) {
      console.log('Form data:', this.nhapKhoForm.value);
      this.message.success('Lưu phiếu nhập kho thành công!');
      // Gọi API lưu dữ liệu ở đây
    } else {
      // Đánh dấu tất cả các field chưa hợp lệ
      Object.values(this.nhapKhoForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      this.message.error('Vui lòng điền đầy đủ thông tin!');
    }
  }

  // Hàm reset form
  onReset(): void {
    this.nhapKhoForm.reset();
  }

  // Formatter: Hiển thị số với dấu phẩy
  formatterVND = (value: number): string => {
    return value ? `${value.toLocaleString('vi-VN')}` : '';
  };

  // Parser: Chuyển chuỗi về số
  parserVND = (value: string): number => {  // <-- Sửa: trả về number
    const parsed = value.replace(/,/g, '');  // Xóa dấu phẩy
    return parseFloat(parsed) || 0;           // Chuyển sang number
  };
}
