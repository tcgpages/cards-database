import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "怒ると 思いっきり 息を 吸い込み どんどん 膨らんでいく。 なんと ２０倍に なることもある。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },

	attacks: [
		{
			name: { ja: "ねむりのはどう" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ダブルスマッシュ" },
			damage: "90×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×90ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568741 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [40],
}

export default card
