import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火山の ふもとに 生息する。 ５本の ツノから 炎を 出して 襲ってきた 敵を 撃退する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604659 },
		},
	],
	rarity: "None",
	dexId: [636],
}

export default card
