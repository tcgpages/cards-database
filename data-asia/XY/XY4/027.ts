import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "電気を 帯びた 糸で ワナを 仕掛ける。感電して 動けない 獲物を ゆっくりと いただくのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "スパイダートリップ" },
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをこんらんにする。" },
		},
		{
			name: { ja: "エレキネット" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563985,
				tcgplayer: 603569,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563985 },
		},
	],
	rarity: "Uncommon",
	dexId: [596],
}

export default card
