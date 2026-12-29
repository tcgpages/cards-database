import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "ナマズンの 群れが 水面を 跳ねる 光景は 地震の 前触れと 信じられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドジョッチ" },

	attacks: [
		{
			name: { ja: "おおゆらし" },
			damage: 180,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。トラッシュできないなら、このワザは失敗。" },
		},
		{
			name: { ja: "マッドショット" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735208 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [340],
}

export default card
