import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ガントル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "パワーが みなぎると オレンジ色の 結晶が 光り 輝く。 洞穴で 地下水を 探す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンゴロ" },

	attacks: [
		{
			name: { ja: "うちおとす" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンが闘タイプの抵抗力を持っているなら、60ダメージを追加。" },
		},
		{
			name: { ja: "パワージェム" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570020,
				tcgplayer: 600792,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570020,
				tcgplayer: 600792,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [525],
}

export default card
