import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "ぜんしんから つよい じりょくを だしている。３この チビノーズと よばれる ユニットを あやつる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },
	level: 44,

	attacks: [
		{
			name: { ja: "いわなだれ" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "トリプルノーズ" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676450,
				tcgplayer: 607937,
			},
		},
	],
	rarity: "None",
	dexId: [476],
}

export default card
