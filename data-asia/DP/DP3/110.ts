import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "ひとびとを ふかい ねむりに さそい ゆめを みせる のうりょくを もつ。 しんげつの よるに かつどうする。" },
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "やみのほうこう" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、相手を相手のベンチポケモンと入れ替えてよい。（入れ替えるベンチポケモンは相手プレイヤーが選ぶ。）" },
		},
		{
			name: { ja: "スリープホール" },
			damage: "40+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手がねむりなら、40ダメージを追加。ねむりでないなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698893,
				tcgplayer: 605903,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698893,
				tcgplayer: 605903,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [491],
}

export default card
