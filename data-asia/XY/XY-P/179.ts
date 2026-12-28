import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "鋭い ツメの 先には 強い 電気が 流れており ほんの少し かするだけで 相手を気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみなりのキバ" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602083,
				cardmarket: 553603,
			},
		},
	],
	rarity: "Promo",
	dexId: [404],
}

export default card
