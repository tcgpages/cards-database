import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "タネあかし" },
			effect: { ja: "自分の番に1回使える。おたがいのプレイヤーは、それぞれ、相手に手札を見せる。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジャグリング" },
			damage: "10×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668951,
				tcgplayer: 608636,
			},
		},
	],
	rarity: "Rare",
	dexId: [122],
}

export default card
