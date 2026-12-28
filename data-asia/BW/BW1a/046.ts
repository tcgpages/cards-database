import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バッフロン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "激しい 頭突きを 食らわせても ふさふさの 体毛が ダメージを 吸収して くれるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リベンジ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、70ダメージを追加。" },
		},
		{
			name: { ja: "アフロブレイク" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570036,
				tcgplayer: 600793,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570036,
				tcgplayer: 600793,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [626],
}

export default card
