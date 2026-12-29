import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "オオスバメ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "森に 住む 獲物を 見つけると 上空から 急降下。 鋭い ツメで 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "スバメ" },

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "つばめがえし" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563666,
				tcgplayer: 603870,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563666,
				tcgplayer: 603870,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [277],
}

export default card
