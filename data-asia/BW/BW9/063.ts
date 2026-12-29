import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "縄張りにある おいしい 木の実や 果物の なる 木 には ツメで 傷跡を つける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	attacks: [
		{
			name: { ja: "アドレナブロー" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+50」される。" },
		},
		{
			name: { ja: "かいりき" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567575,
				tcgplayer: 602782,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567575,
				tcgplayer: 602782,
			},
		},
	],
	rarity: "Common",
	dexId: [217],
}

export default card
