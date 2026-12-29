import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ラッタGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "アローラ コラッタ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "なげすてまくる" },
			damage: "40×",
			cost: [],
			effect: { ja: "自分の手札を2枚までトラッシュし、その枚数×40ダメージ。" },
		},
		{
			name: { ja: "ひっさつまえば" },
			damage: 150,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "グッズマニアGX" },
			cost: [],
			effect: { ja: "自分の山札にあるグッズを6枚まで、相手に見せてから、手札に加える。そして山札を切る。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598238,
				cardmarket: 469329,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [20],
}

export default card
