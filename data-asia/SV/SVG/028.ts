import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "パフュートン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "きめ細かく 艶やかな 肌が 自慢。 尻尾の 先端から 凝縮した 香りを 放つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "グルトン" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "レッグスタンプ" },
			damage: 130,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744991,
				tcgplayer: 589051,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [916],
}

export default card
