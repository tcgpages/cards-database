import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "せかいじゅうを かけめぐり よごれた みずを きよめている。 きたかぜと ともに はしりさる。" },
	stage: "Basic",
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "アクアリカバー" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のトラッシュの「水ポケモン」を3枚まで選び、相手プレイヤーに見せてから、手札に加える。" },
		},
	],

	attacks: [
		{
			name: { ja: "キュアストリーム" },
			damage: 60,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザによるダメージは、「-20」される。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698806,
				tcgplayer: 605981,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698806,
				tcgplayer: 605981,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [245],
}

export default card
