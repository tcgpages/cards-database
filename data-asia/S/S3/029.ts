import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ウオチルドン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "周囲を 凍りつかせて 獲物を 捕まえるが 口が 頭の 上に あるので 食べづらい。" },
	stage: "Stage1",
	evolveFrom: { ja: "めずらしい化石" },

	attacks: [
		{
			name: { ja: "かたいかお" },
			damage: 90,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-60」される。" },
		},
		{
			name: { ja: "コールドブレス" },
			damage: 130,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568734 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [883],
}

export default card
