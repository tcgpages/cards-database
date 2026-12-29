import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "アズマオウ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "ツノで 川底の 岩を くりぬき 巣をつくるのは 産みつけた タマゴが 流されないように するためだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "トサキント" },

	attacks: [
		{
			name: { ja: "つのではがす" },
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。" },
		},
		{
			name: { ja: "つきさす" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568493 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [119],
}

export default card
