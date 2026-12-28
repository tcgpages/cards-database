import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "アルセウスLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "アルセウス" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "マルチタイプ" },
			effect: { ja: "このポケモンのタイプは、レベルアップ前のタイプと同じになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイキックボルト" },
			damage: 100,
			cost: ["Lightning", "Psychic", "Colorless"],
			effect: { ja: "自分の雷エネルギーと超エネルギーを、それぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675975 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675975,
				tcgplayer: 609413,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [493],
}

export default card
