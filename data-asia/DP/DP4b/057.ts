import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "そらを とぶ すがたは まるで わたぐものように みえる。 ソプラノの こえで ハミングする。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },
	level: 42,

	attacks: [
		{
			name: { ja: "りゅうのいぶき" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "わたぐも" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受ける、相手の「進化ポケモン」のワザのダメージは、「-30」される。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698647,
				tcgplayer: 606816,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698647,
				tcgplayer: 606816,
			},
		},
	],
	rarity: "Rare",
	dexId: [334],
}

export default card
