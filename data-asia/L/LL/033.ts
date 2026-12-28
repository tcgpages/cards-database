import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	attacks: [
		{
			name: { ja: "くろいひとみ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "スタジアムパワー" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "場に「スタジアム」が出ているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 668967 },
		},
	],
	rarity: "Holo Rare",
	dexId: [334],
}

export default card
