import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "プラズマで できた からだを もつ。 でんかせいひんに もぐりこみ わるさを することで しられている。" },
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "テレビーム" },
			damage: "30+",
			cost: ["Lightning", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698687,
				tcgplayer: 606788,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698687,
				tcgplayer: 606788,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [479],
}

export default card
