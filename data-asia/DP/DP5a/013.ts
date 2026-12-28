import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "バクーダ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "せなかに かざんを もつ ポケモン。 たいないの マグマが ふえると ふるえた あとに だいばくはつする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドンメル" },
	level: 41,

	attacks: [
		{
			name: { ja: "ふんか" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "おたがいの山札の上から、カードをそれぞれ1枚ずつトラッシュし、その中のエネルギーの枚数×30ダメージを追加。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 80,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698459,
				tcgplayer: 606885,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698459,
				tcgplayer: 606885,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [323],
}

export default card
