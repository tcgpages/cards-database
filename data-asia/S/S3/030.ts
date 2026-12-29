import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Yumi",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "静電気を 体毛に たくわえて 放電する。 嵐が 近づくと 全身から 火花を 散らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568735 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [309],
}

export default card
