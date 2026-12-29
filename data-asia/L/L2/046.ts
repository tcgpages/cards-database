import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "こうてつのように かたい カラで ぜんしんを おおっている。 なかの しょうたいは ふめい。" },
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },

	attacks: [
		{
			name: { ja: "ミラーショット" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "みんなでばくはつ" },
			damage: "30×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の場の「クヌギダマ」と「フォレトス」の数×30ダメージ。自分の場の「クヌギダマ」と「フォレトス」全員にも、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669048,
				tcgplayer: 608840,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669048 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669048 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669048 },
		},
	],
	rarity: "Holo Rare",
	dexId: [205],
}

export default card
