import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "きけんを かんじとると りょうみみを たてて けいかいする。さむい よるは けがわに かおを うずめて ねむる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "ピヨピヨパンチ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "まるくなる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676425,
				tcgplayer: 607928,
			},
		},
	],
	rarity: "None",
	dexId: [427],
}

export default card
