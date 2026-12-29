import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "からだの あなの なかで こどもを そだてる。 ミツハニーを あやつる フェロモンを ぶんぴつする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ぼうぎょサイン" },
			effect: { ja: "自分のベンチの草ポケモン全員は、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッハウインド" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンの「にげるエネルギー」は、すべてなくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669005,
				tcgplayer: 608802,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669005 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669005 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669005 },
		},
	],
	rarity: "Rare",
	dexId: [416],
}

export default card
