import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ハガネール" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "イワーク" },
	level: 63,

	attacks: [
		{
			name: { ja: "ちからをふるう" },
			cost: ["Colorless"],
			effect: {
				ja: "自分のエネルギーの数ぶんまで、相手のポケモンを選ぶ。その後、選んだポケモン全員に、それぞれ20ダメージ。（同じポケモンを何回選んでも、与えるダメージは20ダメージ。）",
			},
		},
		{
			name: { ja: "アイアンテール" },
			damage: "100×",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690628,
				tcgplayer: 608225,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690628,
				tcgplayer: 608225,
			},
		},
	],
	rarity: "Rare",
	dexId: [208],
}

export default card
