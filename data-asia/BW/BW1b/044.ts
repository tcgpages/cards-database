import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ムーランド" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "海や 山で 遭難した 人を 救助する ことが 得意。 とても 賢い ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハーデリア" },

	attacks: [
		{
			name: { ja: "かぎわける" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数ぶん、自分のトラッシュから好きなカードを選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザを使えない。" },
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
				cardmarket: 569978,
				tcgplayer: 600889,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569978,
				tcgplayer: 600889,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [508],
}

export default card
