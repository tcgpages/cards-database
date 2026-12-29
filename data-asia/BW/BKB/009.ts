import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "ワシボン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "大きな 相手に 立ち向かうのは 勇敢 ではなく 無謀だから。 でも そうして 鍛え 強くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくつつき" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604959,
				cardmarket: 568021,
			},
		},
	],
	rarity: "None",
	dexId: [627],
}

export default card
