import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "ハネの りんぷんは みずをはじく。 どんな あめが ふっていても ミツを あつめるため とびまわる。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },

	attacks: [
		{
			name: { ja: "ヒーリングパウダー" },
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」ずつ回復する。" },
		},
		{
			name: { ja: "ふきとばし" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669996,
				tcgplayer: 608238,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669996,
				tcgplayer: 608309,
			},
		},
	],
	rarity: "Rare",
	dexId: [12],
}

export default card
