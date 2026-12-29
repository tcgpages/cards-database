import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ゴローン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "けわしい がけの ちゅうふくに いくつもの よこあなを みつけたら それは ゴローンの すみか。" },
	stage: "Stage1",
	evolveFrom: { ja: "イシツブテ" },
	level: 34,

	attacks: [
		{
			name: { ja: "れんぞくいわなげ" },
			damage: "30×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "いわなだれ" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699071,
				tcgplayer: 605883,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699071,
				tcgplayer: 605883,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [75],
}

export default card
