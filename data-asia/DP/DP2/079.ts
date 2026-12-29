import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "つちを たべる ポケモン。 おおきな やまを たいらげると せいちょうのため ねむりはじめる。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "やまをくらう" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "のぞむなら、自分の山札を1枚トラッシュしてよい。その場合、10ダメージを追加し、自分をねむりにする。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699073,
				tcgplayer: 605778,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699073,
				tcgplayer: 605778,
			},
		},
	],
	rarity: "Common",
	dexId: [246],
}

export default card
