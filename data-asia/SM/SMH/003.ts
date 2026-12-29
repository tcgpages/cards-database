import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "レディアン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "星明りが エネルギーと いわれるが 普通に 木の実も 大好物。 昼間は 草に 包まって 寝てる。" },
	stage: "Stage1",
	evolveFrom: { ja: "レディバ" },

	attacks: [
		{
			name: { ja: "スピードスター" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
		{
			name: { ja: "れんぞくパンチ" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564881,
				tcgplayer: 599217,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [166],
}

export default card
