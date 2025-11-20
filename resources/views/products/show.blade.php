<x-layout>
    <h1>{{ $product->name }}</h1>

    <p><strong>Apraksts:</strong> {{ $product->description }}</p>
    <p><strong>Cena:</strong> €{{ number_format($product->price, 2, ',', ' ') }}</p>
    <p><strong>Daudzums noliktavā:</strong>
        <span id="product-quantity">{{ $product->quantity }}</span>
    </p>
    <p><strong>Statuss:</strong> {{ $product->status }}</p>
    <p><strong>Derīguma termiņš:</strong> {{ $product->expiration_date }}</p>

    <div class="quantity-controls">
        <button
            class="quantity-btn"
            data-action="increase"
            data-url="{{ route('products.increase', $product) }}"
        >
            + Palielināt
        </button>

        <button
            class="quantity-btn"
            data-action="decrease"
            data-url="{{ route('products.decrease', $product) }}"
        >
            − Samazināt
        </button>
    </div>

    <h3>Birkas</h3>
<div id="tags-container">
    @foreach($product->tags as $tag)
        <span class="tag-item" data-name="{{ $tag->name }}">
            {{ $tag->name }} <button type="button" class="remove-tag">×</button>
        </span>
    @endforeach
</div>

<input type="text" id="tag-input" placeholder="Pievienot birku..." autocomplete="off">
<button id="add-tag-btn" type="button">Pievienot</button>

<form id="update-tags-form" action="{{ route('products.addTags', $product) }}" method="POST">
    @csrf
    <input type="hidden" name="tags" id="tags-hidden">
    <button type="submit">Saglabāt birkas</button>
</form>



    <p><a href="{{ route('products.index') }}">Atpakaļ uz produktu sarakstu</a></p>

    <!-- CSRF token priekš AJAX -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- JS fails -->
    @vite(['resources/js/product-quantity.js',
    'resources/js/product-tags.js'])
</x-layout>
