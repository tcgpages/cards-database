import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "電気を 帯びた 糸で ワナを 仕掛ける。 感電して 動けない 獲物を ゆっくりと いただくのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "20×",
			cost: ["Lightning"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "エレキガット" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンに、にげるために必要なエネルギーがないなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569262,
				tcgplayer: 601386,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [596],
}

export default card
