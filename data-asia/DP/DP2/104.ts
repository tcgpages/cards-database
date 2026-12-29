import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "バンギラスが あばれると やまが くずれ かわが うまるため ちずを かきかえる ことになる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },
	level: 57,

	attacks: [
		{
			name: { ja: "しっぺがえし" },
			damage: "40+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のサイドの枚数が1枚なら、40ダメージを追加し、相手の山札のカードを上から3枚トラッシュ。" },
		},
		{
			name: { ja: "グラウンドバーン" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Darkness", "Darkness"],
			effect: { ja: "おたがいの山札の上から、カードをそれぞれ1枚ずつトラッシュし、その中のエネルギーの枚数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699098,
				tcgplayer: 605811,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699098,
				tcgplayer: 605811,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [248],
}

export default card
