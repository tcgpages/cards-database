import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ローブシン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "コンクリートを 作る 技術は ２０００年前に ローブシンから 教わったと 考えられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドテッコツ" },

	attacks: [
		{
			name: { ja: "めざましビンタ" },
			damage: "30+",
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、60ダメージを追加。その後、相手のバトルポケモンの特殊状態をすべて回復する。" },
		},
		{
			name: { ja: "ばくれつパンチ" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加し、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564523,
				tcgplayer: 603111,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564523,
				tcgplayer: 603111,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [534],
}

export default card
