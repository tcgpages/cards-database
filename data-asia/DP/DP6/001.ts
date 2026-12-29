import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ねをはる" },
			cost: ["Colorless"],
			effect: {
				ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、自分の山札の草エネルギーを1枚、自分につける。その後、山札を切る。つけた場合、次の相手の番、自分はワザのダメージや効果を受けない。",
			},
		},
		{
			name: { ja: "くすぐる" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690560,
				tcgplayer: 608228,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690560,
				tcgplayer: 608228,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
