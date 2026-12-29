import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ニョロトノ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "3ひき いじょう ニョロトノが あつまると かならず どなるような なきごえで がっしょうを はじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ひっくりかえる" },
			effect: { ja: "自分の番に1回使える。自分のベンチの水ポケモンを1匹選び、バトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "だいがっしょう" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分の場の水ポケモンの数ぶんコインを投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670014,
				tcgplayer: 608256,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670014 },
		},
	],
	rarity: "Holo Rare",
	dexId: [186],
}

export default card
