import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },
	level: 66,

	attacks: [
		{
			name: { ja: "いかりのドリル" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
		{
			name: { ja: "マウントスクラップ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージで、相手の残りHPがなくなったなら、相手の山札のカードを上から3枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677609,
				tcgplayer: 607408,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 677609,
				tcgplayer: 607408,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [464],
}

export default card
