import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "大岩も 粉々に 砕く 波動と 呼ばれる 力を 操って 獲物を 狩る。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "スパイクドロー" },
			damage: 40,
			cost: ["Metal"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "ナックルインパクト" },
			damage: 160,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571946 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [448],
}

export default card
