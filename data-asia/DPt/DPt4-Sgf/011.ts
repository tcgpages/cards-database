import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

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
			name: { ja: "メテオブラスト" },
			damage: 100,
			cost: ["Grass", "Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザのダメージは「50」になる。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675992 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 675992 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [493],
}

export default card
