import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "しょくぶつのように こうごうせいを するため リーフィアの まわりは すんだ くうきに つつまれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 40,

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "リーフブレード" },
			damage: "50+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676418,
				tcgplayer: 607920,
			},
		},
	],
	rarity: "None",
	dexId: [470],
}

export default card
