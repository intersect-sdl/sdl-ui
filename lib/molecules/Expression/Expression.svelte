<script lang="ts">
	import './Document.css'

	import { EditorState } from 'prosemirror-state';
	import { EditorView } from 'prosemirror-view';
	import { DOMParser } from 'prosemirror-model';
	import { keymap } from 'prosemirror-keymap';
	import { baseKeymap, toggleMark, setBlockType } from 'prosemirror-commands';

	import { mdxSchema } from './Editor/schema';

	import { onMount, onDestroy, createEventDispatcher } from 'svelte';

	let prosemirrorNode: Node | ((editor: HTMLElement) => void) | { mount: HTMLElement } | null,
		editorView: EditorView,
		editorState;

	onMount(() => {
		editorState = EditorState.create({
			doc: DOMParser.fromSchema(mdxSchema).parse(document.querySelector('#prosemirror-content')),
			plugins: [keymap(baseKeymap)]
		});

		editorView = new EditorView(prosemirrorNode, { state: editorState });
	});

	onDestroy(() => {
		if (editorView) editorView.destroy();
	});
</script>

<div id="prosemirror-content" style="display: none;">
	<h1>Title</h1>
	<p>
		Lorem ipsum odor amet, consectetuer adipiscing elit. Facilisis etiam finibus mauris penatibus
		nec eleifend massa maecenas? Iaculis ut scelerisque ultrices erat bibendum quam dapibus montes
		facilisis. Sapien dictum aenean inceptos lorem cursus sagittis lacinia metus hendrerit.
		Avolutpat dolor dui ridiculus fringilla neque. Tempus maecenas hendrerit in posuere; tortor sit
		gravida. Ut nisl nascetur duis leo finibus vel parturient adipiscing integer? Eget vulputate
		euismod pellentesque volutpat ultricies. Eu lorem parturient sit sem odio cursus.
	</p>
	<p>
		Cubilia lacinia posuere metus, ante penatibus posuere. Porttitor nibh pellentesque nunc semper
		libero penatibus nullam tincidunt pretium. Nibh id egestas placerat; venenatis vivamus varius
		fusce montes. Viverra pellentesque cubilia placerat, luctus cursus venenatis inceptos. Ornare
		dapibus eros fusce vivamus parturient non. Vel arcu hendrerit nec nascetur iaculis interdum eros
		tellus sed. Laoreet aenean habitasse luctus tellus bibendum feugiat. Per vehicula sit
		condimentum tristique praesent dictum ornare fermentum. Condimentum hac sit pharetra posuere
		primis dignissim at.
	</p>
	<p>
		Justo turpis taciti lectus himenaeos interdum etiam vitae. Taciti nibh sem ornare velit a
		efficitur commodo. Non cras hac interdum semper laoreet semper varius quis. Posuere nec senectus
		vel, a taciti sapien. Nibh lobortis sed finibus nisi semper viverra tellus metus fusce. Porta
		nulla est efficitur, fames iaculis torquent curae. Dignissim tempor tortor primis habitasse
		vehicula dui condimentum leo.
	</p>
	<p>
		Massa massa ultricies, vel nibh dapibus vestibulum donec habitant. Fermentum facilisis placerat
		aptent cubilia elit montes non. Id dolor faucibus auctor sapien; tempus dui auctor convallis.
		Suspendisse facilisi senectus porttitor leo arcu est suspendisse. Ridiculus morbi hac egestas
		libero auctor arcu vestibulum eu. Donec neque laoreet dis rutrum morbi aliquet senectus. Et
		blandit bibendum leo ullamcorper mi. Maecenas non est mattis sit, volutpat scelerisque finibus.
	</p>
	<p>
		Volutpat gravida faucibus nunc dapibus augue feugiat. Fusce aenean egestas taciti neque augue
		turpis. Tortor urna id ante vestibulum luctus. Blandit mattis diam dictumst praesent penatibus
		lacus facilisi. Aliquet nullam taciti curabitur molestie ridiculus libero ullamcorper. Nullam
		fusce nascetur nulla ullamcorper, ullamcorper dapibus litora. Aliquam fusce arcu eros, at
		natoque leo. Congue dolor aliquam euismod facilisi platea urna ex.
	</p>
</div>

<main>
	<article class="doc-container" id="prosemirror-editor" bind:this={prosemirrorNode}>
	</article>
</main>
