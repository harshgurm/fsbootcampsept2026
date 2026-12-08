import {AbstractControl} from '@angular/forms';

export function customPasswordValidator(control: AbstractControl) {
    if(control.value && control.value.toLowerCase() === 'password') {
        return { invalidPassword: true };
    }
    return null;
}