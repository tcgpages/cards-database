import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウGL" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	attacks: [
		{
			name: { ja: "かみなりとばし" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "いかずちれんさ" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678107,
				tcgplayer: 607195,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678107 },
		},
	],
	rarity: "Rare",
	dexId: [26],
	suffix: "SP",
}

export default card
