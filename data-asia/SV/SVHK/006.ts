import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "岩狗狗",
		th: "อิวังโค",
		id: "Rockruff"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		'zh-tw': "年幼時期非常容易親近。雖然長大後脾氣會變得粗暴， 卻絕不會忘記主人的恩情。",
		th: "ตอนยังเล็กค่อนข้างเชื่อง พอโตแล้วดุร้ายขึ้น แต่ไม่ลืมบุญคุณเจ้าของ",
		id: "Rockruff sangat jinak saat masih kecil. Meskipun tumbuh menjadi kasar, Pokémon ini tidak pernah melupakan kebaikan pemiliknya."
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "握手拳",
			th: "หมัดมือ",
			id: "Pukulan Jabat Tangan"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "かがやくゲッコウガ" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "忍者のように 神出鬼没。  素早い 動きで 翻弄しつつ  水の 手裏剣で 切り裂く。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かくしふだ" },
			effect: { ja: "自分の番に、自分の手札からエネルギーを1枚トラッシュするなら、1回使える。自分の山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "げっこうしゅりけん" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン2匹に、それぞれ90ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 752257,
				tcgplayer: 588701,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [658],
}

export const localized = { ja }
export default card