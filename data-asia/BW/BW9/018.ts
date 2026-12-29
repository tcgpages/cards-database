import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "深海調査で 発見された 珍しい ポケモン。 １億年の あいだ 姿が 変わっていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フォッシルハント" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから、名前に「化石」とつく「グッズ」を2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567530,
				tcgplayer: 602762,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567530,
				tcgplayer: 602762,
			},
		},
	],
	rarity: "Common",
	dexId: [369],
}

export default card
