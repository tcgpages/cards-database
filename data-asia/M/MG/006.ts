import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "カマスジョー" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "尾びれを 回転させ 勢いよく 跳びあがり 水面 近くを 飛ぶ キャモメに 激しく 食らいつく。" },
	stage: "Stage1",
	evolveFrom: { ja: "サシカマス" },

	attacks: [
		{
			name: { ja: "するどいひれ" },
			damage: 40,
			cost: ["Water"],
		},
		{
			name: { ja: "ダイビング" },
			damage: 60,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732892 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [847],
}

export default card
