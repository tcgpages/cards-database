import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],

	description: { ja: "どんな 攻撃にも びくともしない 体を もっているため どんどん 勝負を 仕掛けてくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },

	attacks: [
		{
			name: { ja: "がんばんくずし" },
			damage: 120,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
		{
			name: { ja: "マウンテンスイング" },
			damage: 250,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から5枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570315 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [248],
}

export default card
