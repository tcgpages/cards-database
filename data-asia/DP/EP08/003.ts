import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトス" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "いどうする もりの しょうたいは みずを さがして すみかを うつす ドダイトスの むれだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハヤシガメ" },
	level: "51",

	attacks: [
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "ハードプラント" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分は「ハードプラント」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690684,
				tcgplayer: 609371,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690684,
				tcgplayer: 609371,
			},
		},
	],
	rarity: "None",
	dexId: [389],
}

export default card
