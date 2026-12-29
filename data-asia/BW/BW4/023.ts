import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "スワンナ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "夜明けと ともに スワンナたちは 踊りはじめる。 真ん中で 踊る スワンナが  群れの リーダー。" },
	stage: "Stage1",
	evolveFrom: { ja: "コアルヒー" },

	attacks: [
		{
			name: { ja: "いやしのまい" },
			cost: ["Water"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "れんぞくつつき" },
			damage: "60+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×20ダメージを追加。" },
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
				cardmarket: 569256,
				tcgplayer: 601419,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [581],
}

export default card
