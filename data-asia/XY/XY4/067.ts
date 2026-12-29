import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "オニドリル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "大きな 翼で 大空を 飛び続けることが できる。 １回も 降りなくても 平気だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オニスズメ" },

	attacks: [
		{
			name: { ja: "そらをとぶ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564025,
				tcgplayer: 603561,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564025 },
		},
	],
	rarity: "Uncommon",
	dexId: [22],
}

export default card
