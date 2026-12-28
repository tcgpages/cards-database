import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "スコルピ" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "トリプルポイズン" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のバトルポケモン1匹をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は3個になる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スナイプテール" },
			damage: 40,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、40ダメージ。次の相手の番、相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678648 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678648,
				tcgplayer: 607082,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [452],
}

export default card
