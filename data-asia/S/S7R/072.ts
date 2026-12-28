import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "チャーレムV" },
	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ヨガループ" },
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "相手のポケモン1匹に、ダメカンを2個のせる。このワザで相手のポケモンがきぜつしたなら、この番が終わったら、もう1回自分の番を始める。前の自分の番に、自分のポケモンが「ヨガループ」を使っていたなら、このワザは使えない。",
			},
		},
		{
			name: { ja: "スマッシュアッパー" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569484 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [308],
}

export default card
