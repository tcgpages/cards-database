import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "スバメ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "つよい あいてにも ゆうかんに たちむかう こんじょうの もちぬし。 あたたかい とちを めざして とぶ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分が使う「つつく」のダメージは「30」になる。" },
		},
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698503,
				tcgplayer: 606931,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698503,
				tcgplayer: 606931,
			},
		},
	],
	rarity: "Common",
	dexId: [276],
}

export default card
