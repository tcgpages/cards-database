import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "クスネ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "ほかの ポケモンが みつけた 餌を 掠めて 暮らしている。 ふかふかの 肉球は 足音を たてない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽをふる" },
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568768 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [827],
}

export default card
