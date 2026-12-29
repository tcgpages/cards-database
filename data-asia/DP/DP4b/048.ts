import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "キメこまやかな たいもうは ごくじょうの はだざわり。 いきを すいこんで ふくらむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "おやすみメロディー" },
			effect: { ja: "自分の番に1回使える。おたがいのバトルポケモン全員を、それぞれねむりにする。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふうせんアタック" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の進化前に「ププリン」のカードがあるなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698638,
				tcgplayer: 606876,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698638,
				tcgplayer: 606876,
			},
		},
	],
	rarity: "Rare",
	dexId: [40],
}

export default card
